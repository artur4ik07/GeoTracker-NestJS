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
        data: {"result": {"minY": 28.0, "minX": 0.0, "maxY": 1031.0, "series": [{"data": [[0.0, 28.0], [0.1, 41.0], [0.2, 55.0], [0.3, 64.0], [0.4, 69.0], [0.5, 74.0], [0.6, 80.0], [0.7, 85.0], [0.8, 92.0], [0.9, 97.0], [1.0, 100.0], [1.1, 104.0], [1.2, 107.0], [1.3, 113.0], [1.4, 119.0], [1.5, 124.0], [1.6, 129.0], [1.7, 135.0], [1.8, 138.0], [1.9, 143.0], [2.0, 146.0], [2.1, 149.0], [2.2, 154.0], [2.3, 157.0], [2.4, 161.0], [2.5, 168.0], [2.6, 173.0], [2.7, 177.0], [2.8, 182.0], [2.9, 186.0], [3.0, 189.0], [3.1, 191.0], [3.2, 193.0], [3.3, 195.0], [3.4, 198.0], [3.5, 202.0], [3.6, 205.0], [3.7, 211.0], [3.8, 217.0], [3.9, 232.0], [4.0, 242.0], [4.1, 253.0], [4.2, 271.0], [4.3, 279.0], [4.4, 284.0], [4.5, 289.0], [4.6, 291.0], [4.7, 293.0], [4.8, 296.0], [4.9, 298.0], [5.0, 300.0], [5.1, 302.0], [5.2, 304.0], [5.3, 306.0], [5.4, 307.0], [5.5, 308.0], [5.6, 309.0], [5.7, 311.0], [5.8, 312.0], [5.9, 313.0], [6.0, 314.0], [6.1, 316.0], [6.2, 316.0], [6.3, 317.0], [6.4, 318.0], [6.5, 318.0], [6.6, 319.0], [6.7, 320.0], [6.8, 320.0], [6.9, 321.0], [7.0, 321.0], [7.1, 322.0], [7.2, 322.0], [7.3, 323.0], [7.4, 323.0], [7.5, 324.0], [7.6, 324.0], [7.7, 325.0], [7.8, 325.0], [7.9, 325.0], [8.0, 326.0], [8.1, 326.0], [8.2, 327.0], [8.3, 327.0], [8.4, 328.0], [8.5, 328.0], [8.6, 329.0], [8.7, 329.0], [8.8, 330.0], [8.9, 330.0], [9.0, 330.0], [9.1, 331.0], [9.2, 331.0], [9.3, 332.0], [9.4, 332.0], [9.5, 332.0], [9.6, 333.0], [9.7, 333.0], [9.8, 334.0], [9.9, 334.0], [10.0, 334.0], [10.1, 335.0], [10.2, 335.0], [10.3, 336.0], [10.4, 336.0], [10.5, 336.0], [10.6, 337.0], [10.7, 337.0], [10.8, 337.0], [10.9, 338.0], [11.0, 338.0], [11.1, 338.0], [11.2, 338.0], [11.3, 338.0], [11.4, 339.0], [11.5, 339.0], [11.6, 339.0], [11.7, 339.0], [11.8, 340.0], [11.9, 340.0], [12.0, 340.0], [12.1, 340.0], [12.2, 340.0], [12.3, 341.0], [12.4, 341.0], [12.5, 341.0], [12.6, 342.0], [12.7, 342.0], [12.8, 342.0], [12.9, 342.0], [13.0, 343.0], [13.1, 343.0], [13.2, 343.0], [13.3, 343.0], [13.4, 344.0], [13.5, 344.0], [13.6, 344.0], [13.7, 344.0], [13.8, 345.0], [13.9, 345.0], [14.0, 345.0], [14.1, 345.0], [14.2, 346.0], [14.3, 346.0], [14.4, 346.0], [14.5, 346.0], [14.6, 346.0], [14.7, 347.0], [14.8, 347.0], [14.9, 347.0], [15.0, 347.0], [15.1, 347.0], [15.2, 348.0], [15.3, 348.0], [15.4, 348.0], [15.5, 349.0], [15.6, 349.0], [15.7, 349.0], [15.8, 349.0], [15.9, 349.0], [16.0, 350.0], [16.1, 350.0], [16.2, 350.0], [16.3, 350.0], [16.4, 351.0], [16.5, 351.0], [16.6, 351.0], [16.7, 351.0], [16.8, 351.0], [16.9, 352.0], [17.0, 352.0], [17.1, 352.0], [17.2, 352.0], [17.3, 352.0], [17.4, 352.0], [17.5, 352.0], [17.6, 353.0], [17.7, 353.0], [17.8, 353.0], [17.9, 353.0], [18.0, 353.0], [18.1, 354.0], [18.2, 354.0], [18.3, 354.0], [18.4, 354.0], [18.5, 354.0], [18.6, 354.0], [18.7, 354.0], [18.8, 355.0], [18.9, 355.0], [19.0, 355.0], [19.1, 355.0], [19.2, 355.0], [19.3, 355.0], [19.4, 355.0], [19.5, 356.0], [19.6, 356.0], [19.7, 356.0], [19.8, 356.0], [19.9, 356.0], [20.0, 356.0], [20.1, 356.0], [20.2, 357.0], [20.3, 357.0], [20.4, 357.0], [20.5, 357.0], [20.6, 357.0], [20.7, 357.0], [20.8, 358.0], [20.9, 358.0], [21.0, 358.0], [21.1, 358.0], [21.2, 358.0], [21.3, 358.0], [21.4, 359.0], [21.5, 359.0], [21.6, 359.0], [21.7, 359.0], [21.8, 359.0], [21.9, 360.0], [22.0, 360.0], [22.1, 360.0], [22.2, 360.0], [22.3, 360.0], [22.4, 360.0], [22.5, 361.0], [22.6, 361.0], [22.7, 361.0], [22.8, 361.0], [22.9, 361.0], [23.0, 361.0], [23.1, 362.0], [23.2, 362.0], [23.3, 362.0], [23.4, 362.0], [23.5, 362.0], [23.6, 362.0], [23.7, 362.0], [23.8, 363.0], [23.9, 363.0], [24.0, 363.0], [24.1, 363.0], [24.2, 363.0], [24.3, 364.0], [24.4, 364.0], [24.5, 364.0], [24.6, 364.0], [24.7, 364.0], [24.8, 364.0], [24.9, 364.0], [25.0, 365.0], [25.1, 365.0], [25.2, 365.0], [25.3, 365.0], [25.4, 365.0], [25.5, 365.0], [25.6, 366.0], [25.7, 366.0], [25.8, 366.0], [25.9, 366.0], [26.0, 366.0], [26.1, 366.0], [26.2, 366.0], [26.3, 367.0], [26.4, 367.0], [26.5, 367.0], [26.6, 367.0], [26.7, 367.0], [26.8, 367.0], [26.9, 367.0], [27.0, 368.0], [27.1, 368.0], [27.2, 368.0], [27.3, 368.0], [27.4, 368.0], [27.5, 368.0], [27.6, 368.0], [27.7, 369.0], [27.8, 369.0], [27.9, 369.0], [28.0, 369.0], [28.1, 369.0], [28.2, 369.0], [28.3, 370.0], [28.4, 370.0], [28.5, 370.0], [28.6, 370.0], [28.7, 370.0], [28.8, 370.0], [28.9, 371.0], [29.0, 371.0], [29.1, 371.0], [29.2, 371.0], [29.3, 371.0], [29.4, 371.0], [29.5, 372.0], [29.6, 372.0], [29.7, 372.0], [29.8, 372.0], [29.9, 372.0], [30.0, 372.0], [30.1, 373.0], [30.2, 373.0], [30.3, 373.0], [30.4, 373.0], [30.5, 373.0], [30.6, 373.0], [30.7, 374.0], [30.8, 374.0], [30.9, 374.0], [31.0, 374.0], [31.1, 374.0], [31.2, 375.0], [31.3, 375.0], [31.4, 375.0], [31.5, 375.0], [31.6, 375.0], [31.7, 376.0], [31.8, 376.0], [31.9, 376.0], [32.0, 376.0], [32.1, 377.0], [32.2, 377.0], [32.3, 377.0], [32.4, 377.0], [32.5, 377.0], [32.6, 377.0], [32.7, 378.0], [32.8, 378.0], [32.9, 378.0], [33.0, 378.0], [33.1, 378.0], [33.2, 379.0], [33.3, 379.0], [33.4, 379.0], [33.5, 379.0], [33.6, 379.0], [33.7, 379.0], [33.8, 380.0], [33.9, 380.0], [34.0, 380.0], [34.1, 380.0], [34.2, 380.0], [34.3, 380.0], [34.4, 381.0], [34.5, 381.0], [34.6, 381.0], [34.7, 381.0], [34.8, 381.0], [34.9, 382.0], [35.0, 382.0], [35.1, 382.0], [35.2, 382.0], [35.3, 382.0], [35.4, 382.0], [35.5, 383.0], [35.6, 383.0], [35.7, 383.0], [35.8, 383.0], [35.9, 384.0], [36.0, 384.0], [36.1, 384.0], [36.2, 384.0], [36.3, 384.0], [36.4, 384.0], [36.5, 385.0], [36.6, 385.0], [36.7, 385.0], [36.8, 385.0], [36.9, 385.0], [37.0, 386.0], [37.1, 386.0], [37.2, 386.0], [37.3, 386.0], [37.4, 386.0], [37.5, 387.0], [37.6, 387.0], [37.7, 387.0], [37.8, 387.0], [37.9, 387.0], [38.0, 388.0], [38.1, 388.0], [38.2, 388.0], [38.3, 389.0], [38.4, 389.0], [38.5, 389.0], [38.6, 389.0], [38.7, 389.0], [38.8, 390.0], [38.9, 390.0], [39.0, 390.0], [39.1, 390.0], [39.2, 391.0], [39.3, 391.0], [39.4, 391.0], [39.5, 391.0], [39.6, 391.0], [39.7, 392.0], [39.8, 392.0], [39.9, 392.0], [40.0, 392.0], [40.1, 393.0], [40.2, 393.0], [40.3, 393.0], [40.4, 393.0], [40.5, 393.0], [40.6, 394.0], [40.7, 394.0], [40.8, 394.0], [40.9, 394.0], [41.0, 394.0], [41.1, 394.0], [41.2, 395.0], [41.3, 395.0], [41.4, 395.0], [41.5, 396.0], [41.6, 396.0], [41.7, 396.0], [41.8, 396.0], [41.9, 397.0], [42.0, 397.0], [42.1, 397.0], [42.2, 397.0], [42.3, 398.0], [42.4, 398.0], [42.5, 398.0], [42.6, 398.0], [42.7, 398.0], [42.8, 399.0], [42.9, 399.0], [43.0, 399.0], [43.1, 399.0], [43.2, 400.0], [43.3, 400.0], [43.4, 400.0], [43.5, 400.0], [43.6, 400.0], [43.7, 401.0], [43.8, 401.0], [43.9, 401.0], [44.0, 401.0], [44.1, 402.0], [44.2, 402.0], [44.3, 402.0], [44.4, 403.0], [44.5, 403.0], [44.6, 403.0], [44.7, 404.0], [44.8, 404.0], [44.9, 404.0], [45.0, 404.0], [45.1, 405.0], [45.2, 405.0], [45.3, 405.0], [45.4, 405.0], [45.5, 406.0], [45.6, 406.0], [45.7, 406.0], [45.8, 407.0], [45.9, 407.0], [46.0, 407.0], [46.1, 408.0], [46.2, 408.0], [46.3, 408.0], [46.4, 409.0], [46.5, 409.0], [46.6, 409.0], [46.7, 410.0], [46.8, 410.0], [46.9, 410.0], [47.0, 411.0], [47.1, 411.0], [47.2, 411.0], [47.3, 412.0], [47.4, 412.0], [47.5, 412.0], [47.6, 413.0], [47.7, 413.0], [47.8, 414.0], [47.9, 414.0], [48.0, 414.0], [48.1, 415.0], [48.2, 415.0], [48.3, 415.0], [48.4, 416.0], [48.5, 416.0], [48.6, 416.0], [48.7, 417.0], [48.8, 417.0], [48.9, 418.0], [49.0, 418.0], [49.1, 419.0], [49.2, 419.0], [49.3, 419.0], [49.4, 420.0], [49.5, 420.0], [49.6, 420.0], [49.7, 421.0], [49.8, 421.0], [49.9, 422.0], [50.0, 422.0], [50.1, 423.0], [50.2, 423.0], [50.3, 423.0], [50.4, 424.0], [50.5, 424.0], [50.6, 425.0], [50.7, 425.0], [50.8, 426.0], [50.9, 426.0], [51.0, 427.0], [51.1, 427.0], [51.2, 427.0], [51.3, 427.0], [51.4, 428.0], [51.5, 428.0], [51.6, 429.0], [51.7, 429.0], [51.8, 429.0], [51.9, 430.0], [52.0, 430.0], [52.1, 431.0], [52.2, 431.0], [52.3, 432.0], [52.4, 432.0], [52.5, 432.0], [52.6, 433.0], [52.7, 433.0], [52.8, 434.0], [52.9, 434.0], [53.0, 434.0], [53.1, 435.0], [53.2, 435.0], [53.3, 435.0], [53.4, 436.0], [53.5, 436.0], [53.6, 436.0], [53.7, 437.0], [53.8, 437.0], [53.9, 437.0], [54.0, 438.0], [54.1, 438.0], [54.2, 439.0], [54.3, 439.0], [54.4, 439.0], [54.5, 440.0], [54.6, 440.0], [54.7, 441.0], [54.8, 441.0], [54.9, 441.0], [55.0, 441.0], [55.1, 442.0], [55.2, 442.0], [55.3, 443.0], [55.4, 443.0], [55.5, 444.0], [55.6, 444.0], [55.7, 444.0], [55.8, 445.0], [55.9, 445.0], [56.0, 446.0], [56.1, 446.0], [56.2, 447.0], [56.3, 447.0], [56.4, 448.0], [56.5, 448.0], [56.6, 449.0], [56.7, 449.0], [56.8, 449.0], [56.9, 450.0], [57.0, 450.0], [57.1, 450.0], [57.2, 451.0], [57.3, 451.0], [57.4, 452.0], [57.5, 452.0], [57.6, 452.0], [57.7, 453.0], [57.8, 453.0], [57.9, 453.0], [58.0, 454.0], [58.1, 455.0], [58.2, 455.0], [58.3, 455.0], [58.4, 456.0], [58.5, 456.0], [58.6, 457.0], [58.7, 457.0], [58.8, 458.0], [58.9, 458.0], [59.0, 459.0], [59.1, 459.0], [59.2, 460.0], [59.3, 460.0], [59.4, 460.0], [59.5, 461.0], [59.6, 461.0], [59.7, 462.0], [59.8, 462.0], [59.9, 463.0], [60.0, 463.0], [60.1, 463.0], [60.2, 464.0], [60.3, 465.0], [60.4, 465.0], [60.5, 466.0], [60.6, 466.0], [60.7, 467.0], [60.8, 468.0], [60.9, 468.0], [61.0, 469.0], [61.1, 470.0], [61.2, 471.0], [61.3, 471.0], [61.4, 471.0], [61.5, 472.0], [61.6, 472.0], [61.7, 473.0], [61.8, 473.0], [61.9, 474.0], [62.0, 474.0], [62.1, 475.0], [62.2, 476.0], [62.3, 476.0], [62.4, 477.0], [62.5, 478.0], [62.6, 478.0], [62.7, 478.0], [62.8, 479.0], [62.9, 479.0], [63.0, 480.0], [63.1, 480.0], [63.2, 481.0], [63.3, 481.0], [63.4, 482.0], [63.5, 482.0], [63.6, 483.0], [63.7, 483.0], [63.8, 484.0], [63.9, 484.0], [64.0, 485.0], [64.1, 486.0], [64.2, 486.0], [64.3, 486.0], [64.4, 487.0], [64.5, 488.0], [64.6, 488.0], [64.7, 489.0], [64.8, 489.0], [64.9, 490.0], [65.0, 490.0], [65.1, 491.0], [65.2, 491.0], [65.3, 492.0], [65.4, 493.0], [65.5, 494.0], [65.6, 494.0], [65.7, 495.0], [65.8, 495.0], [65.9, 496.0], [66.0, 497.0], [66.1, 497.0], [66.2, 498.0], [66.3, 498.0], [66.4, 499.0], [66.5, 500.0], [66.6, 500.0], [66.7, 501.0], [66.8, 502.0], [66.9, 503.0], [67.0, 503.0], [67.1, 504.0], [67.2, 504.0], [67.3, 504.0], [67.4, 505.0], [67.5, 506.0], [67.6, 506.0], [67.7, 507.0], [67.8, 507.0], [67.9, 508.0], [68.0, 508.0], [68.1, 509.0], [68.2, 509.0], [68.3, 509.0], [68.4, 510.0], [68.5, 510.0], [68.6, 511.0], [68.7, 511.0], [68.8, 512.0], [68.9, 512.0], [69.0, 513.0], [69.1, 513.0], [69.2, 514.0], [69.3, 514.0], [69.4, 515.0], [69.5, 515.0], [69.6, 516.0], [69.7, 516.0], [69.8, 517.0], [69.9, 518.0], [70.0, 518.0], [70.1, 519.0], [70.2, 519.0], [70.3, 520.0], [70.4, 520.0], [70.5, 521.0], [70.6, 521.0], [70.7, 522.0], [70.8, 522.0], [70.9, 523.0], [71.0, 523.0], [71.1, 524.0], [71.2, 524.0], [71.3, 524.0], [71.4, 525.0], [71.5, 525.0], [71.6, 526.0], [71.7, 526.0], [71.8, 526.0], [71.9, 527.0], [72.0, 527.0], [72.1, 528.0], [72.2, 528.0], [72.3, 528.0], [72.4, 528.0], [72.5, 529.0], [72.6, 529.0], [72.7, 530.0], [72.8, 530.0], [72.9, 530.0], [73.0, 531.0], [73.1, 531.0], [73.2, 531.0], [73.3, 532.0], [73.4, 532.0], [73.5, 532.0], [73.6, 533.0], [73.7, 533.0], [73.8, 533.0], [73.9, 534.0], [74.0, 534.0], [74.1, 535.0], [74.2, 535.0], [74.3, 535.0], [74.4, 536.0], [74.5, 536.0], [74.6, 536.0], [74.7, 537.0], [74.8, 538.0], [74.9, 538.0], [75.0, 538.0], [75.1, 539.0], [75.2, 540.0], [75.3, 540.0], [75.4, 540.0], [75.5, 541.0], [75.6, 541.0], [75.7, 542.0], [75.8, 542.0], [75.9, 543.0], [76.0, 543.0], [76.1, 544.0], [76.2, 544.0], [76.3, 545.0], [76.4, 545.0], [76.5, 546.0], [76.6, 546.0], [76.7, 547.0], [76.8, 547.0], [76.9, 548.0], [77.0, 548.0], [77.1, 549.0], [77.2, 549.0], [77.3, 550.0], [77.4, 550.0], [77.5, 551.0], [77.6, 551.0], [77.7, 552.0], [77.8, 552.0], [77.9, 553.0], [78.0, 554.0], [78.1, 554.0], [78.2, 554.0], [78.3, 555.0], [78.4, 556.0], [78.5, 556.0], [78.6, 557.0], [78.7, 558.0], [78.8, 558.0], [78.9, 559.0], [79.0, 560.0], [79.1, 561.0], [79.2, 561.0], [79.3, 561.0], [79.4, 562.0], [79.5, 563.0], [79.6, 563.0], [79.7, 564.0], [79.8, 565.0], [79.9, 565.0], [80.0, 566.0], [80.1, 567.0], [80.2, 567.0], [80.3, 568.0], [80.4, 568.0], [80.5, 569.0], [80.6, 570.0], [80.7, 571.0], [80.8, 572.0], [80.9, 572.0], [81.0, 573.0], [81.1, 574.0], [81.2, 575.0], [81.3, 576.0], [81.4, 577.0], [81.5, 578.0], [81.6, 578.0], [81.7, 579.0], [81.8, 580.0], [81.9, 580.0], [82.0, 580.0], [82.1, 581.0], [82.2, 582.0], [82.3, 582.0], [82.4, 583.0], [82.5, 583.0], [82.6, 584.0], [82.7, 585.0], [82.8, 585.0], [82.9, 586.0], [83.0, 586.0], [83.1, 587.0], [83.2, 588.0], [83.3, 588.0], [83.4, 589.0], [83.5, 589.0], [83.6, 590.0], [83.7, 591.0], [83.8, 592.0], [83.9, 593.0], [84.0, 594.0], [84.1, 595.0], [84.2, 595.0], [84.3, 596.0], [84.4, 597.0], [84.5, 597.0], [84.6, 598.0], [84.7, 598.0], [84.8, 599.0], [84.9, 600.0], [85.0, 600.0], [85.1, 601.0], [85.2, 602.0], [85.3, 602.0], [85.4, 604.0], [85.5, 604.0], [85.6, 605.0], [85.7, 606.0], [85.8, 606.0], [85.9, 607.0], [86.0, 608.0], [86.1, 609.0], [86.2, 610.0], [86.3, 611.0], [86.4, 612.0], [86.5, 613.0], [86.6, 613.0], [86.7, 614.0], [86.8, 615.0], [86.9, 615.0], [87.0, 616.0], [87.1, 618.0], [87.2, 619.0], [87.3, 619.0], [87.4, 620.0], [87.5, 621.0], [87.6, 622.0], [87.7, 623.0], [87.8, 624.0], [87.9, 625.0], [88.0, 626.0], [88.1, 627.0], [88.2, 628.0], [88.3, 629.0], [88.4, 630.0], [88.5, 630.0], [88.6, 631.0], [88.7, 633.0], [88.8, 634.0], [88.9, 635.0], [89.0, 636.0], [89.1, 637.0], [89.2, 639.0], [89.3, 640.0], [89.4, 642.0], [89.5, 643.0], [89.6, 644.0], [89.7, 646.0], [89.8, 648.0], [89.9, 649.0], [90.0, 650.0], [90.1, 652.0], [90.2, 653.0], [90.3, 655.0], [90.4, 656.0], [90.5, 658.0], [90.6, 659.0], [90.7, 660.0], [90.8, 662.0], [90.9, 663.0], [91.0, 665.0], [91.1, 667.0], [91.2, 669.0], [91.3, 671.0], [91.4, 673.0], [91.5, 674.0], [91.6, 676.0], [91.7, 678.0], [91.8, 680.0], [91.9, 682.0], [92.0, 684.0], [92.1, 687.0], [92.2, 689.0], [92.3, 691.0], [92.4, 694.0], [92.5, 695.0], [92.6, 697.0], [92.7, 698.0], [92.8, 700.0], [92.9, 701.0], [93.0, 703.0], [93.1, 704.0], [93.2, 707.0], [93.3, 709.0], [93.4, 710.0], [93.5, 713.0], [93.6, 714.0], [93.7, 716.0], [93.8, 717.0], [93.9, 719.0], [94.0, 722.0], [94.1, 725.0], [94.2, 728.0], [94.3, 730.0], [94.4, 732.0], [94.5, 736.0], [94.6, 739.0], [94.7, 741.0], [94.8, 743.0], [94.9, 745.0], [95.0, 747.0], [95.1, 750.0], [95.2, 754.0], [95.3, 756.0], [95.4, 760.0], [95.5, 763.0], [95.6, 765.0], [95.7, 769.0], [95.8, 772.0], [95.9, 774.0], [96.0, 776.0], [96.1, 778.0], [96.2, 779.0], [96.3, 783.0], [96.4, 786.0], [96.5, 788.0], [96.6, 791.0], [96.7, 793.0], [96.8, 796.0], [96.9, 801.0], [97.0, 803.0], [97.1, 806.0], [97.2, 810.0], [97.3, 814.0], [97.4, 819.0], [97.5, 823.0], [97.6, 828.0], [97.7, 831.0], [97.8, 833.0], [97.9, 835.0], [98.0, 839.0], [98.1, 843.0], [98.2, 846.0], [98.3, 847.0], [98.4, 851.0], [98.5, 856.0], [98.6, 862.0], [98.7, 865.0], [98.8, 867.0], [98.9, 869.0], [99.0, 870.0], [99.1, 871.0], [99.2, 874.0], [99.3, 879.0], [99.4, 883.0], [99.5, 885.0], [99.6, 889.0], [99.7, 895.0], [99.8, 904.0], [99.9, 926.0], [100.0, 1031.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 4806.0, "series": [{"data": [[0.0, 123.0], [600.0, 997.0], [300.0, 4806.0], [700.0, 516.0], [400.0, 2928.0], [100.0, 309.0], [200.0, 192.0], [800.0, 363.0], [900.0, 25.0], [500.0, 2317.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4199.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8379.0, "series": [{"data": [[0.0, 8379.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4199.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 12.016759776536315, "minX": 1.79684568E12, "maxY": 49.79559118236473, "series": [{"data": [[1.79684574E12, 48.00077990953051], [1.79684568E12, 12.016759776536315], [1.7968458E12, 49.79559118236473]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968458E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 99.6923076923077, "minX": 1.0, "maxY": 742.0, "series": [{"data": [[2.0, 671.0], [3.0, 691.0], [4.0, 702.0], [5.0, 726.0], [6.0, 739.0], [7.0, 459.33333333333337], [8.0, 355.0], [9.0, 99.6923076923077], [10.0, 105.41935483870967], [11.0, 161.28571428571428], [12.0, 127.44], [13.0, 113.06896551724137], [14.0, 112.31034482758618], [15.0, 198.66666666666669], [16.0, 213.92857142857142], [17.0, 189.04347826086956], [18.0, 202.07407407407408], [19.0, 195.40000000000003], [20.0, 160.54838709677418], [21.0, 202.07999999999996], [22.0, 256.15384615384613], [23.0, 273.82758620689657], [24.0, 193.47826086956522], [25.0, 251.76], [26.0, 200.31034482758616], [27.0, 209.65625], [28.0, 202.21739130434784], [29.0, 335.1333333333333], [30.0, 303.5333333333333], [31.0, 250.18181818181816], [32.0, 340.8260869565217], [33.0, 261.15624999999994], [34.0, 219.42424242424244], [35.0, 307.43750000000006], [36.0, 425.0], [37.0, 491.54999999999995], [38.0, 389.92307692307696], [39.0, 337.87999999999994], [40.0, 317.5769230769231], [41.0, 362.45], [42.0, 436.0], [43.0, 596.0], [44.0, 622.5238095238096], [45.0, 547.5000000000001], [46.0, 482.5625], [47.0, 489.83333333333326], [48.0, 463.6842105263158], [49.0, 488.7058823529411], [50.0, 472.10342754058854], [1.0, 742.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.343138813801936, 458.0461122595009]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 522.0833333333334, "minX": 1.79684568E12, "maxY": 874971.5, "series": [{"data": [[1.79684574E12, 874971.5], [1.79684568E12, 24429.983333333334], [1.7968458E12, 817249.7833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684574E12, 18698.75], [1.79684568E12, 522.0833333333334], [1.7968458E12, 17465.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968458E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 114.82122905027931, "minX": 1.79684568E12, "maxY": 479.37842351369403, "series": [{"data": [[1.79684574E12, 447.70441428794237], [1.79684568E12, 114.82122905027931], [1.7968458E12, 479.37842351369403]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968458E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 114.66480446927373, "minX": 1.79684568E12, "maxY": 479.3690714762855, "series": [{"data": [[1.79684574E12, 447.68491654967943], [1.79684568E12, 114.66480446927373], [1.7968458E12, 479.3690714762855]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968458E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 1.6217434869739615, "minX": 1.79684568E12, "maxY": 16.1173184357542, "series": [{"data": [[1.79684574E12, 1.8568086102012085], [1.79684568E12, 16.1173184357542], [1.7968458E12, 1.6217434869739615]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968458E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 28.0, "minX": 1.79684568E12, "maxY": 1031.0, "series": [{"data": [[1.79684574E12, 1031.0], [1.79684568E12, 607.0], [1.7968458E12, 1020.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684574E12, 626.0], [1.79684568E12, 180.0], [1.7968458E12, 696.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684574E12, 825.0], [1.79684568E12, 590.9999999999998], [1.7968458E12, 885.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684574E12, 704.0], [1.79684568E12, 250.0], [1.7968458E12, 796.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684574E12, 64.0], [1.79684568E12, 28.0], [1.7968458E12, 278.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684574E12, 414.0], [1.79684568E12, 89.0], [1.7968458E12, 434.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968458E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 78.0, "minX": 44.0, "maxY": 868.0, "series": [{"data": [[44.0, 827.5], [57.0, 815.5], [58.0, 868.0], [61.0, 865.0], [67.0, 78.0], [64.0, 752.0], [71.0, 641.0], [70.0, 528.5], [75.0, 620.0], [74.0, 750.0], [73.0, 677.0], [77.0, 534.0], [76.0, 730.5], [79.0, 625.0], [80.0, 510.5], [82.0, 647.0], [87.0, 455.0], [86.0, 582.0], [90.0, 514.5], [93.0, 519.0], [92.0, 589.5], [94.0, 362.0], [96.0, 501.5], [97.0, 394.0], [99.0, 517.0], [101.0, 460.0], [103.0, 450.0], [102.0, 460.5], [106.0, 444.5], [107.0, 463.0], [104.0, 468.5], [105.0, 472.5], [111.0, 359.0], [108.0, 407.5], [110.0, 374.0], [109.0, 441.0], [112.0, 369.0], [113.0, 372.5], [114.0, 402.0], [119.0, 173.0], [118.0, 414.5], [117.0, 400.0], [116.0, 434.0], [120.0, 384.0], [123.0, 404.5], [122.0, 457.5], [126.0, 386.0], [125.0, 367.0], [124.0, 383.5], [132.0, 382.5], [131.0, 368.0], [128.0, 361.5], [130.0, 357.5], [134.0, 361.5], [129.0, 381.0], [142.0, 359.0], [137.0, 359.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 142.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 78.0, "minX": 44.0, "maxY": 868.0, "series": [{"data": [[44.0, 827.5], [57.0, 815.5], [58.0, 868.0], [61.0, 865.0], [67.0, 78.0], [64.0, 752.0], [71.0, 641.0], [70.0, 528.5], [75.0, 620.0], [74.0, 750.0], [73.0, 677.0], [77.0, 534.0], [76.0, 730.5], [79.0, 625.0], [80.0, 510.5], [82.0, 647.0], [87.0, 455.0], [86.0, 582.0], [90.0, 514.5], [93.0, 519.0], [92.0, 589.5], [94.0, 362.0], [96.0, 501.5], [97.0, 394.0], [99.0, 517.0], [101.0, 460.0], [103.0, 450.0], [102.0, 460.5], [106.0, 444.5], [107.0, 463.0], [104.0, 468.5], [105.0, 472.5], [111.0, 359.0], [108.0, 407.5], [110.0, 374.0], [109.0, 441.0], [112.0, 369.0], [113.0, 372.5], [114.0, 402.0], [119.0, 172.5], [118.0, 414.5], [117.0, 400.0], [116.0, 434.0], [120.0, 384.0], [123.0, 404.5], [122.0, 457.5], [126.0, 386.0], [125.0, 367.0], [124.0, 383.5], [132.0, 382.5], [131.0, 368.0], [128.0, 361.5], [130.0, 357.5], [134.0, 361.5], [129.0, 381.0], [142.0, 358.5], [137.0, 359.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 142.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 3.25, "minX": 1.79684568E12, "maxY": 107.41666666666667, "series": [{"data": [[1.79684574E12, 107.41666666666667], [1.79684568E12, 3.25], [1.7968458E12, 98.96666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968458E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79684568E12, "maxY": 106.85, "series": [{"data": [[1.79684574E12, 106.85], [1.79684568E12, 2.9833333333333334], [1.7968458E12, 99.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968458E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79684568E12, "maxY": 106.85, "series": [{"data": [[1.79684574E12, 106.85], [1.79684568E12, 2.9833333333333334], [1.7968458E12, 99.8]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968458E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79684568E12, "maxY": 106.85, "series": [{"data": [[1.79684574E12, 106.85], [1.79684568E12, 2.9833333333333334], [1.7968458E12, 99.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968458E12, "title": "Total Transactions Per Second"}},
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

