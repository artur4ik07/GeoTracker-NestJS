/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 20.0, "minX": 0.0, "maxY": 1220.0, "series": [{"data": [[0.0, 20.0], [0.1, 58.0], [0.2, 64.0], [0.3, 74.0], [0.4, 80.0], [0.5, 88.0], [0.6, 94.0], [0.7, 98.0], [0.8, 103.0], [0.9, 106.0], [1.0, 109.0], [1.1, 113.0], [1.2, 117.0], [1.3, 120.0], [1.4, 125.0], [1.5, 131.0], [1.6, 137.0], [1.7, 142.0], [1.8, 150.0], [1.9, 154.0], [2.0, 165.0], [2.1, 171.0], [2.2, 177.0], [2.3, 185.0], [2.4, 199.0], [2.5, 226.0], [2.6, 238.0], [2.7, 249.0], [2.8, 253.0], [2.9, 256.0], [3.0, 260.0], [3.1, 264.0], [3.2, 267.0], [3.3, 271.0], [3.4, 280.0], [3.5, 286.0], [3.6, 289.0], [3.7, 292.0], [3.8, 296.0], [3.9, 298.0], [4.0, 299.0], [4.1, 301.0], [4.2, 303.0], [4.3, 305.0], [4.4, 305.0], [4.5, 307.0], [4.6, 309.0], [4.7, 310.0], [4.8, 311.0], [4.9, 312.0], [5.0, 313.0], [5.1, 313.0], [5.2, 314.0], [5.3, 315.0], [5.4, 315.0], [5.5, 316.0], [5.6, 317.0], [5.7, 318.0], [5.8, 318.0], [5.9, 319.0], [6.0, 319.0], [6.1, 320.0], [6.2, 321.0], [6.3, 321.0], [6.4, 322.0], [6.5, 322.0], [6.6, 323.0], [6.7, 323.0], [6.8, 324.0], [6.9, 324.0], [7.0, 325.0], [7.1, 325.0], [7.2, 326.0], [7.3, 326.0], [7.4, 327.0], [7.5, 327.0], [7.6, 328.0], [7.7, 328.0], [7.8, 328.0], [7.9, 329.0], [8.0, 330.0], [8.1, 330.0], [8.2, 330.0], [8.3, 331.0], [8.4, 331.0], [8.5, 332.0], [8.6, 332.0], [8.7, 333.0], [8.8, 333.0], [8.9, 333.0], [9.0, 334.0], [9.1, 334.0], [9.2, 335.0], [9.3, 335.0], [9.4, 336.0], [9.5, 336.0], [9.6, 336.0], [9.7, 337.0], [9.8, 337.0], [9.9, 338.0], [10.0, 338.0], [10.1, 338.0], [10.2, 338.0], [10.3, 339.0], [10.4, 339.0], [10.5, 339.0], [10.6, 340.0], [10.7, 340.0], [10.8, 340.0], [10.9, 341.0], [11.0, 341.0], [11.1, 341.0], [11.2, 342.0], [11.3, 342.0], [11.4, 342.0], [11.5, 342.0], [11.6, 343.0], [11.7, 343.0], [11.8, 343.0], [11.9, 343.0], [12.0, 344.0], [12.1, 344.0], [12.2, 344.0], [12.3, 345.0], [12.4, 345.0], [12.5, 345.0], [12.6, 345.0], [12.7, 346.0], [12.8, 346.0], [12.9, 346.0], [13.0, 346.0], [13.1, 346.0], [13.2, 347.0], [13.3, 347.0], [13.4, 347.0], [13.5, 347.0], [13.6, 348.0], [13.7, 348.0], [13.8, 348.0], [13.9, 348.0], [14.0, 349.0], [14.1, 349.0], [14.2, 349.0], [14.3, 349.0], [14.4, 350.0], [14.5, 350.0], [14.6, 350.0], [14.7, 350.0], [14.8, 350.0], [14.9, 350.0], [15.0, 351.0], [15.1, 351.0], [15.2, 351.0], [15.3, 351.0], [15.4, 351.0], [15.5, 352.0], [15.6, 352.0], [15.7, 352.0], [15.8, 352.0], [15.9, 352.0], [16.0, 353.0], [16.1, 353.0], [16.2, 353.0], [16.3, 353.0], [16.4, 353.0], [16.5, 354.0], [16.6, 354.0], [16.7, 354.0], [16.8, 354.0], [16.9, 354.0], [17.0, 355.0], [17.1, 355.0], [17.2, 355.0], [17.3, 355.0], [17.4, 355.0], [17.5, 355.0], [17.6, 355.0], [17.7, 356.0], [17.8, 356.0], [17.9, 356.0], [18.0, 356.0], [18.1, 356.0], [18.2, 357.0], [18.3, 357.0], [18.4, 357.0], [18.5, 357.0], [18.6, 357.0], [18.7, 357.0], [18.8, 358.0], [18.9, 358.0], [19.0, 358.0], [19.1, 358.0], [19.2, 358.0], [19.3, 358.0], [19.4, 359.0], [19.5, 359.0], [19.6, 359.0], [19.7, 359.0], [19.8, 359.0], [19.9, 359.0], [20.0, 360.0], [20.1, 360.0], [20.2, 360.0], [20.3, 360.0], [20.4, 360.0], [20.5, 361.0], [20.6, 361.0], [20.7, 361.0], [20.8, 361.0], [20.9, 361.0], [21.0, 362.0], [21.1, 362.0], [21.2, 362.0], [21.3, 362.0], [21.4, 362.0], [21.5, 363.0], [21.6, 363.0], [21.7, 363.0], [21.8, 363.0], [21.9, 363.0], [22.0, 364.0], [22.1, 364.0], [22.2, 364.0], [22.3, 364.0], [22.4, 364.0], [22.5, 365.0], [22.6, 365.0], [22.7, 365.0], [22.8, 365.0], [22.9, 365.0], [23.0, 365.0], [23.1, 366.0], [23.2, 366.0], [23.3, 366.0], [23.4, 366.0], [23.5, 366.0], [23.6, 366.0], [23.7, 366.0], [23.8, 367.0], [23.9, 367.0], [24.0, 367.0], [24.1, 367.0], [24.2, 367.0], [24.3, 368.0], [24.4, 368.0], [24.5, 368.0], [24.6, 368.0], [24.7, 368.0], [24.8, 368.0], [24.9, 369.0], [25.0, 369.0], [25.1, 369.0], [25.2, 369.0], [25.3, 369.0], [25.4, 369.0], [25.5, 370.0], [25.6, 370.0], [25.7, 370.0], [25.8, 370.0], [25.9, 370.0], [26.0, 371.0], [26.1, 371.0], [26.2, 371.0], [26.3, 371.0], [26.4, 371.0], [26.5, 371.0], [26.6, 371.0], [26.7, 372.0], [26.8, 372.0], [26.9, 372.0], [27.0, 372.0], [27.1, 372.0], [27.2, 372.0], [27.3, 373.0], [27.4, 373.0], [27.5, 373.0], [27.6, 373.0], [27.7, 373.0], [27.8, 374.0], [27.9, 374.0], [28.0, 374.0], [28.1, 374.0], [28.2, 374.0], [28.3, 374.0], [28.4, 375.0], [28.5, 375.0], [28.6, 375.0], [28.7, 375.0], [28.8, 375.0], [28.9, 375.0], [29.0, 376.0], [29.1, 376.0], [29.2, 376.0], [29.3, 376.0], [29.4, 376.0], [29.5, 376.0], [29.6, 377.0], [29.7, 377.0], [29.8, 377.0], [29.9, 377.0], [30.0, 377.0], [30.1, 377.0], [30.2, 378.0], [30.3, 378.0], [30.4, 378.0], [30.5, 378.0], [30.6, 378.0], [30.7, 379.0], [30.8, 379.0], [30.9, 379.0], [31.0, 379.0], [31.1, 379.0], [31.2, 379.0], [31.3, 380.0], [31.4, 380.0], [31.5, 380.0], [31.6, 380.0], [31.7, 380.0], [31.8, 380.0], [31.9, 381.0], [32.0, 381.0], [32.1, 381.0], [32.2, 381.0], [32.3, 382.0], [32.4, 382.0], [32.5, 382.0], [32.6, 382.0], [32.7, 382.0], [32.8, 383.0], [32.9, 383.0], [33.0, 383.0], [33.1, 383.0], [33.2, 384.0], [33.3, 384.0], [33.4, 384.0], [33.5, 384.0], [33.6, 384.0], [33.7, 385.0], [33.8, 385.0], [33.9, 385.0], [34.0, 385.0], [34.1, 385.0], [34.2, 386.0], [34.3, 386.0], [34.4, 386.0], [34.5, 386.0], [34.6, 386.0], [34.7, 387.0], [34.8, 387.0], [34.9, 387.0], [35.0, 387.0], [35.1, 388.0], [35.2, 388.0], [35.3, 388.0], [35.4, 388.0], [35.5, 388.0], [35.6, 388.0], [35.7, 389.0], [35.8, 389.0], [35.9, 389.0], [36.0, 389.0], [36.1, 389.0], [36.2, 389.0], [36.3, 390.0], [36.4, 390.0], [36.5, 390.0], [36.6, 390.0], [36.7, 390.0], [36.8, 391.0], [36.9, 391.0], [37.0, 391.0], [37.1, 391.0], [37.2, 391.0], [37.3, 392.0], [37.4, 392.0], [37.5, 392.0], [37.6, 392.0], [37.7, 393.0], [37.8, 393.0], [37.9, 393.0], [38.0, 393.0], [38.1, 393.0], [38.2, 394.0], [38.3, 394.0], [38.4, 394.0], [38.5, 394.0], [38.6, 395.0], [38.7, 395.0], [38.8, 395.0], [38.9, 395.0], [39.0, 395.0], [39.1, 396.0], [39.2, 396.0], [39.3, 396.0], [39.4, 396.0], [39.5, 397.0], [39.6, 397.0], [39.7, 397.0], [39.8, 397.0], [39.9, 397.0], [40.0, 398.0], [40.1, 398.0], [40.2, 398.0], [40.3, 398.0], [40.4, 399.0], [40.5, 399.0], [40.6, 399.0], [40.7, 399.0], [40.8, 400.0], [40.9, 400.0], [41.0, 400.0], [41.1, 400.0], [41.2, 400.0], [41.3, 401.0], [41.4, 401.0], [41.5, 401.0], [41.6, 401.0], [41.7, 401.0], [41.8, 402.0], [41.9, 402.0], [42.0, 402.0], [42.1, 402.0], [42.2, 402.0], [42.3, 402.0], [42.4, 402.0], [42.5, 403.0], [42.6, 403.0], [42.7, 403.0], [42.8, 403.0], [42.9, 403.0], [43.0, 404.0], [43.1, 404.0], [43.2, 404.0], [43.3, 404.0], [43.4, 404.0], [43.5, 404.0], [43.6, 405.0], [43.7, 405.0], [43.8, 405.0], [43.9, 405.0], [44.0, 405.0], [44.1, 406.0], [44.2, 406.0], [44.3, 406.0], [44.4, 407.0], [44.5, 407.0], [44.6, 407.0], [44.7, 408.0], [44.8, 408.0], [44.9, 408.0], [45.0, 408.0], [45.1, 409.0], [45.2, 409.0], [45.3, 409.0], [45.4, 410.0], [45.5, 410.0], [45.6, 410.0], [45.7, 410.0], [45.8, 411.0], [45.9, 411.0], [46.0, 411.0], [46.1, 412.0], [46.2, 412.0], [46.3, 412.0], [46.4, 413.0], [46.5, 413.0], [46.6, 414.0], [46.7, 414.0], [46.8, 414.0], [46.9, 414.0], [47.0, 415.0], [47.1, 415.0], [47.2, 415.0], [47.3, 416.0], [47.4, 416.0], [47.5, 416.0], [47.6, 417.0], [47.7, 417.0], [47.8, 417.0], [47.9, 417.0], [48.0, 418.0], [48.1, 418.0], [48.2, 418.0], [48.3, 419.0], [48.4, 419.0], [48.5, 419.0], [48.6, 419.0], [48.7, 420.0], [48.8, 420.0], [48.9, 420.0], [49.0, 421.0], [49.1, 421.0], [49.2, 421.0], [49.3, 422.0], [49.4, 422.0], [49.5, 422.0], [49.6, 423.0], [49.7, 423.0], [49.8, 423.0], [49.9, 424.0], [50.0, 424.0], [50.1, 424.0], [50.2, 425.0], [50.3, 425.0], [50.4, 425.0], [50.5, 426.0], [50.6, 426.0], [50.7, 426.0], [50.8, 427.0], [50.9, 428.0], [51.0, 428.0], [51.1, 428.0], [51.2, 429.0], [51.3, 429.0], [51.4, 430.0], [51.5, 430.0], [51.6, 430.0], [51.7, 431.0], [51.8, 431.0], [51.9, 432.0], [52.0, 432.0], [52.1, 432.0], [52.2, 433.0], [52.3, 433.0], [52.4, 434.0], [52.5, 434.0], [52.6, 435.0], [52.7, 435.0], [52.8, 436.0], [52.9, 436.0], [53.0, 437.0], [53.1, 437.0], [53.2, 437.0], [53.3, 438.0], [53.4, 438.0], [53.5, 439.0], [53.6, 439.0], [53.7, 440.0], [53.8, 440.0], [53.9, 441.0], [54.0, 441.0], [54.1, 442.0], [54.2, 442.0], [54.3, 443.0], [54.4, 443.0], [54.5, 444.0], [54.6, 444.0], [54.7, 444.0], [54.8, 445.0], [54.9, 445.0], [55.0, 446.0], [55.1, 446.0], [55.2, 447.0], [55.3, 447.0], [55.4, 447.0], [55.5, 448.0], [55.6, 448.0], [55.7, 449.0], [55.8, 449.0], [55.9, 449.0], [56.0, 450.0], [56.1, 450.0], [56.2, 451.0], [56.3, 451.0], [56.4, 452.0], [56.5, 452.0], [56.6, 453.0], [56.7, 453.0], [56.8, 453.0], [56.9, 454.0], [57.0, 455.0], [57.1, 455.0], [57.2, 455.0], [57.3, 456.0], [57.4, 457.0], [57.5, 457.0], [57.6, 458.0], [57.7, 458.0], [57.8, 459.0], [57.9, 459.0], [58.0, 459.0], [58.1, 460.0], [58.2, 460.0], [58.3, 461.0], [58.4, 461.0], [58.5, 462.0], [58.6, 462.0], [58.7, 463.0], [58.8, 463.0], [58.9, 464.0], [59.0, 464.0], [59.1, 465.0], [59.2, 466.0], [59.3, 466.0], [59.4, 467.0], [59.5, 467.0], [59.6, 467.0], [59.7, 468.0], [59.8, 468.0], [59.9, 469.0], [60.0, 469.0], [60.1, 470.0], [60.2, 470.0], [60.3, 470.0], [60.4, 471.0], [60.5, 471.0], [60.6, 472.0], [60.7, 472.0], [60.8, 472.0], [60.9, 473.0], [61.0, 473.0], [61.1, 474.0], [61.2, 474.0], [61.3, 475.0], [61.4, 475.0], [61.5, 475.0], [61.6, 476.0], [61.7, 476.0], [61.8, 477.0], [61.9, 477.0], [62.0, 477.0], [62.1, 478.0], [62.2, 478.0], [62.3, 479.0], [62.4, 480.0], [62.5, 480.0], [62.6, 480.0], [62.7, 481.0], [62.8, 481.0], [62.9, 482.0], [63.0, 482.0], [63.1, 482.0], [63.2, 483.0], [63.3, 483.0], [63.4, 484.0], [63.5, 484.0], [63.6, 484.0], [63.7, 485.0], [63.8, 485.0], [63.9, 485.0], [64.0, 485.0], [64.1, 486.0], [64.2, 486.0], [64.3, 486.0], [64.4, 487.0], [64.5, 487.0], [64.6, 487.0], [64.7, 488.0], [64.8, 488.0], [64.9, 488.0], [65.0, 489.0], [65.1, 489.0], [65.2, 489.0], [65.3, 490.0], [65.4, 490.0], [65.5, 491.0], [65.6, 491.0], [65.7, 492.0], [65.8, 492.0], [65.9, 492.0], [66.0, 493.0], [66.1, 493.0], [66.2, 493.0], [66.3, 494.0], [66.4, 494.0], [66.5, 495.0], [66.6, 495.0], [66.7, 496.0], [66.8, 496.0], [66.9, 496.0], [67.0, 497.0], [67.1, 497.0], [67.2, 497.0], [67.3, 497.0], [67.4, 498.0], [67.5, 498.0], [67.6, 498.0], [67.7, 499.0], [67.8, 499.0], [67.9, 500.0], [68.0, 500.0], [68.1, 500.0], [68.2, 501.0], [68.3, 501.0], [68.4, 502.0], [68.5, 502.0], [68.6, 503.0], [68.7, 503.0], [68.8, 504.0], [68.9, 504.0], [69.0, 504.0], [69.1, 505.0], [69.2, 505.0], [69.3, 506.0], [69.4, 506.0], [69.5, 506.0], [69.6, 507.0], [69.7, 507.0], [69.8, 507.0], [69.9, 508.0], [70.0, 508.0], [70.1, 508.0], [70.2, 509.0], [70.3, 509.0], [70.4, 509.0], [70.5, 509.0], [70.6, 510.0], [70.7, 510.0], [70.8, 511.0], [70.9, 511.0], [71.0, 511.0], [71.1, 512.0], [71.2, 512.0], [71.3, 513.0], [71.4, 513.0], [71.5, 513.0], [71.6, 514.0], [71.7, 514.0], [71.8, 514.0], [71.9, 514.0], [72.0, 515.0], [72.1, 515.0], [72.2, 515.0], [72.3, 516.0], [72.4, 516.0], [72.5, 517.0], [72.6, 517.0], [72.7, 517.0], [72.8, 518.0], [72.9, 518.0], [73.0, 518.0], [73.1, 519.0], [73.2, 519.0], [73.3, 520.0], [73.4, 520.0], [73.5, 521.0], [73.6, 521.0], [73.7, 522.0], [73.8, 522.0], [73.9, 522.0], [74.0, 523.0], [74.1, 523.0], [74.2, 524.0], [74.3, 524.0], [74.4, 524.0], [74.5, 525.0], [74.6, 525.0], [74.7, 526.0], [74.8, 526.0], [74.9, 526.0], [75.0, 527.0], [75.1, 527.0], [75.2, 528.0], [75.3, 528.0], [75.4, 528.0], [75.5, 529.0], [75.6, 529.0], [75.7, 529.0], [75.8, 530.0], [75.9, 530.0], [76.0, 530.0], [76.1, 531.0], [76.2, 531.0], [76.3, 531.0], [76.4, 532.0], [76.5, 532.0], [76.6, 532.0], [76.7, 533.0], [76.8, 533.0], [76.9, 534.0], [77.0, 534.0], [77.1, 535.0], [77.2, 535.0], [77.3, 536.0], [77.4, 536.0], [77.5, 536.0], [77.6, 537.0], [77.7, 537.0], [77.8, 538.0], [77.9, 538.0], [78.0, 538.0], [78.1, 539.0], [78.2, 539.0], [78.3, 540.0], [78.4, 540.0], [78.5, 540.0], [78.6, 541.0], [78.7, 542.0], [78.8, 542.0], [78.9, 542.0], [79.0, 543.0], [79.1, 543.0], [79.2, 544.0], [79.3, 544.0], [79.4, 544.0], [79.5, 545.0], [79.6, 545.0], [79.7, 545.0], [79.8, 546.0], [79.9, 546.0], [80.0, 547.0], [80.1, 547.0], [80.2, 548.0], [80.3, 548.0], [80.4, 549.0], [80.5, 549.0], [80.6, 550.0], [80.7, 550.0], [80.8, 551.0], [80.9, 551.0], [81.0, 552.0], [81.1, 552.0], [81.2, 553.0], [81.3, 553.0], [81.4, 553.0], [81.5, 554.0], [81.6, 554.0], [81.7, 555.0], [81.8, 555.0], [81.9, 556.0], [82.0, 556.0], [82.1, 557.0], [82.2, 558.0], [82.3, 558.0], [82.4, 559.0], [82.5, 559.0], [82.6, 560.0], [82.7, 560.0], [82.8, 561.0], [82.9, 562.0], [83.0, 562.0], [83.1, 563.0], [83.2, 564.0], [83.3, 564.0], [83.4, 565.0], [83.5, 566.0], [83.6, 567.0], [83.7, 568.0], [83.8, 569.0], [83.9, 569.0], [84.0, 570.0], [84.1, 571.0], [84.2, 571.0], [84.3, 572.0], [84.4, 572.0], [84.5, 573.0], [84.6, 574.0], [84.7, 574.0], [84.8, 574.0], [84.9, 575.0], [85.0, 575.0], [85.1, 575.0], [85.2, 576.0], [85.3, 576.0], [85.4, 577.0], [85.5, 577.0], [85.6, 578.0], [85.7, 578.0], [85.8, 579.0], [85.9, 579.0], [86.0, 580.0], [86.1, 581.0], [86.2, 581.0], [86.3, 582.0], [86.4, 583.0], [86.5, 585.0], [86.6, 585.0], [86.7, 586.0], [86.8, 587.0], [86.9, 588.0], [87.0, 589.0], [87.1, 591.0], [87.2, 592.0], [87.3, 593.0], [87.4, 594.0], [87.5, 595.0], [87.6, 596.0], [87.7, 597.0], [87.8, 598.0], [87.9, 599.0], [88.0, 599.0], [88.1, 601.0], [88.2, 602.0], [88.3, 602.0], [88.4, 603.0], [88.5, 605.0], [88.6, 606.0], [88.7, 607.0], [88.8, 608.0], [88.9, 610.0], [89.0, 610.0], [89.1, 611.0], [89.2, 613.0], [89.3, 614.0], [89.4, 615.0], [89.5, 616.0], [89.6, 617.0], [89.7, 619.0], [89.8, 620.0], [89.9, 622.0], [90.0, 623.0], [90.1, 624.0], [90.2, 624.0], [90.3, 625.0], [90.4, 627.0], [90.5, 628.0], [90.6, 628.0], [90.7, 629.0], [90.8, 630.0], [90.9, 632.0], [91.0, 633.0], [91.1, 634.0], [91.2, 636.0], [91.3, 638.0], [91.4, 639.0], [91.5, 641.0], [91.6, 643.0], [91.7, 644.0], [91.8, 645.0], [91.9, 646.0], [92.0, 648.0], [92.1, 649.0], [92.2, 651.0], [92.3, 653.0], [92.4, 654.0], [92.5, 655.0], [92.6, 657.0], [92.7, 659.0], [92.8, 660.0], [92.9, 662.0], [93.0, 664.0], [93.1, 666.0], [93.2, 668.0], [93.3, 670.0], [93.4, 673.0], [93.5, 675.0], [93.6, 677.0], [93.7, 678.0], [93.8, 679.0], [93.9, 681.0], [94.0, 682.0], [94.1, 683.0], [94.2, 684.0], [94.3, 685.0], [94.4, 687.0], [94.5, 689.0], [94.6, 691.0], [94.7, 693.0], [94.8, 695.0], [94.9, 696.0], [95.0, 698.0], [95.1, 700.0], [95.2, 702.0], [95.3, 704.0], [95.4, 706.0], [95.5, 708.0], [95.6, 710.0], [95.7, 712.0], [95.8, 714.0], [95.9, 717.0], [96.0, 719.0], [96.1, 721.0], [96.2, 724.0], [96.3, 725.0], [96.4, 728.0], [96.5, 730.0], [96.6, 732.0], [96.7, 735.0], [96.8, 739.0], [96.9, 742.0], [97.0, 744.0], [97.1, 747.0], [97.2, 751.0], [97.3, 753.0], [97.4, 757.0], [97.5, 759.0], [97.6, 764.0], [97.7, 768.0], [97.8, 773.0], [97.9, 777.0], [98.0, 780.0], [98.1, 785.0], [98.2, 788.0], [98.3, 795.0], [98.4, 807.0], [98.5, 814.0], [98.6, 819.0], [98.7, 827.0], [98.8, 833.0], [98.9, 839.0], [99.0, 846.0], [99.1, 850.0], [99.2, 856.0], [99.3, 863.0], [99.4, 870.0], [99.5, 875.0], [99.6, 881.0], [99.7, 887.0], [99.8, 895.0], [99.9, 930.0], [100.0, 1220.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4660.0, "series": [{"data": [[0.0, 96.0], [600.0, 896.0], [300.0, 4660.0], [1200.0, 1.0], [700.0, 414.0], [100.0, 209.0], [400.0, 3432.0], [200.0, 202.0], [800.0, 188.0], [900.0, 19.0], [500.0, 2553.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 4042.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8630.0, "series": [{"data": [[0.0, 8630.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4042.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 44.300193050192995, "minX": 1.79684934E12, "maxY": 50.0, "series": [{"data": [[1.79684946E12, 49.60330310880829], [1.79684934E12, 44.300193050192995], [1.7968494E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684946E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 99.91999999999999, "minX": 1.0, "maxY": 504.06666666666666, "series": [{"data": [[2.0, 484.0], [3.0, 482.0], [4.0, 481.0], [5.0, 482.0], [6.0, 481.0], [7.0, 482.0], [8.0, 425.0], [9.0, 243.47368421052633], [10.0, 117.29411764705884], [11.0, 129.22222222222223], [12.0, 99.91999999999999], [13.0, 113.39999999999999], [14.0, 116.96000000000001], [15.0, 130.33333333333334], [16.0, 126.24], [17.0, 196.5333333333333], [18.0, 224.10526315789474], [19.0, 282.2857142857143], [20.0, 301.2608695652174], [21.0, 157.74193548387103], [22.0, 150.45161290322582], [23.0, 165.91304347826085], [24.0, 243.35], [25.0, 286.7], [26.0, 302.4444444444444], [27.0, 220.12500000000003], [28.0, 314.73333333333335], [29.0, 293.5416666666667], [30.0, 268.6521739130435], [31.0, 274.7], [32.0, 371.9285714285714], [33.0, 350.32], [34.0, 283.8095238095238], [35.0, 438.0], [36.0, 463.04166666666663], [37.0, 315.5], [38.0, 351.15384615384613], [39.0, 408.24999999999994], [40.0, 332.9047619047619], [41.0, 350.6666666666667], [42.0, 321.27586206896547], [43.0, 311.11111111111114], [44.0, 351.33333333333337], [45.0, 504.06666666666666], [46.0, 493.8148148148148], [47.0, 373.23076923076917], [48.0, 382.2916666666667], [49.0, 398.73913043478257], [50.0, 467.2580042462844], [1.0, 486.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.505366161616436, 453.85392992424335]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 9006.666666666666, "minX": 1.79684934E12, "maxY": 883976.5666666667, "series": [{"data": [[1.79684946E12, 421526.75], [1.79684934E12, 424245.1666666667], [1.7968494E12, 883976.5666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684946E12, 9006.666666666666], [1.79684934E12, 9065.0], [1.7968494E12, 18888.333333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684946E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 410.12001287001294, "minX": 1.79684934E12, "maxY": 481.83031088082845, "series": [{"data": [[1.79684946E12, 481.83031088082845], [1.79684934E12, 410.12001287001294], [1.7968494E12, 461.50277949351437]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684946E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 410.074324324324, "minX": 1.79684934E12, "maxY": 481.8186528497408, "series": [{"data": [[1.79684946E12, 481.8186528497408], [1.79684934E12, 410.074324324324], [1.7968494E12, 461.4939777640531]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684946E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79684934E12, "maxY": 4.084942084942093, "series": [{"data": [[1.79684946E12, 0.0], [1.79684934E12, 4.084942084942093], [1.7968494E12, 1.9891908585546658]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684946E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 20.0, "minX": 1.79684934E12, "maxY": 1220.0, "series": [{"data": [[1.79684946E12, 969.0], [1.79684934E12, 1220.0], [1.7968494E12, 1013.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684946E12, 677.0], [1.79684934E12, 585.0999999999999], [1.7968494E12, 606.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684946E12, 880.0], [1.79684934E12, 846.9099999999999], [1.7968494E12, 769.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684946E12, 744.0999999999995], [1.79684934E12, 712.5499999999997], [1.7968494E12, 662.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684946E12, 290.0], [1.79684934E12, 20.0], [1.7968494E12, 281.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684946E12, 451.0], [1.79684934E12, 391.0], [1.7968494E12, 436.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684946E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 124.5, "minX": 16.0, "maxY": 794.0, "series": [{"data": [[16.0, 124.5], [59.0, 746.0], [60.0, 688.0], [68.0, 704.5], [72.0, 674.0], [73.0, 533.0], [76.0, 728.0], [77.0, 794.0], [80.0, 558.5], [82.0, 610.0], [81.0, 709.0], [83.0, 655.5], [86.0, 380.5], [87.0, 532.0], [89.0, 493.0], [88.0, 516.0], [93.0, 362.0], [95.0, 524.0], [92.0, 545.0], [96.0, 492.5], [98.0, 410.5], [97.0, 502.0], [100.0, 440.0], [101.0, 434.0], [102.0, 446.0], [103.0, 455.0], [106.0, 539.0], [105.0, 419.5], [104.0, 505.0], [107.0, 446.0], [111.0, 401.0], [108.0, 400.0], [109.0, 428.0], [110.0, 440.5], [113.0, 399.0], [114.0, 393.0], [115.0, 435.5], [112.0, 422.0], [117.0, 388.0], [118.0, 380.0], [119.0, 380.0], [116.0, 408.0], [122.0, 316.0], [120.0, 370.5], [123.0, 404.0], [121.0, 396.0], [124.0, 396.0], [127.0, 406.0], [125.0, 403.0], [133.0, 348.0], [131.0, 380.0], [128.0, 444.5], [129.0, 358.0], [132.0, 371.0], [135.0, 344.0], [142.0, 382.5], [141.0, 353.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 142.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 124.0, "minX": 16.0, "maxY": 794.0, "series": [{"data": [[16.0, 124.0], [59.0, 745.0], [60.0, 688.0], [68.0, 704.5], [72.0, 674.0], [73.0, 533.0], [76.0, 728.0], [77.0, 794.0], [80.0, 558.5], [82.0, 610.0], [81.0, 709.0], [83.0, 655.5], [86.0, 380.5], [87.0, 532.0], [89.0, 493.0], [88.0, 516.0], [93.0, 362.0], [95.0, 524.0], [92.0, 545.0], [96.0, 492.5], [98.0, 410.5], [97.0, 502.0], [100.0, 440.0], [101.0, 434.0], [102.0, 446.0], [103.0, 455.0], [106.0, 539.0], [105.0, 419.5], [104.0, 505.0], [107.0, 446.0], [111.0, 401.0], [108.0, 400.0], [109.0, 428.0], [110.0, 440.5], [113.0, 399.0], [114.0, 393.0], [115.0, 435.5], [112.0, 422.0], [117.0, 388.0], [118.0, 380.0], [119.0, 380.0], [116.0, 408.0], [122.0, 316.0], [120.0, 370.5], [123.0, 404.0], [121.0, 396.0], [124.0, 396.0], [127.0, 406.0], [125.0, 403.0], [133.0, 348.0], [131.0, 380.0], [128.0, 444.5], [129.0, 358.0], [132.0, 371.0], [135.0, 344.0], [142.0, 382.5], [141.0, 353.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 142.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 50.63333333333333, "minX": 1.79684934E12, "maxY": 107.93333333333334, "series": [{"data": [[1.79684946E12, 50.63333333333333], [1.79684934E12, 52.63333333333333], [1.7968494E12, 107.93333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684946E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 51.46666666666667, "minX": 1.79684934E12, "maxY": 107.93333333333334, "series": [{"data": [[1.79684946E12, 51.46666666666667], [1.79684934E12, 51.8], [1.7968494E12, 107.93333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684946E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 51.46666666666667, "minX": 1.79684934E12, "maxY": 107.93333333333334, "series": [{"data": [[1.79684946E12, 51.46666666666667], [1.79684934E12, 51.8], [1.7968494E12, 107.93333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684946E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 51.46666666666667, "minX": 1.79684934E12, "maxY": 107.93333333333334, "series": [{"data": [[1.79684946E12, 51.46666666666667], [1.79684934E12, 51.8], [1.7968494E12, 107.93333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684946E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

