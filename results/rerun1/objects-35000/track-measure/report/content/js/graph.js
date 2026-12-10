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
        data: {"result": {"minY": 18.0, "minX": 0.0, "maxY": 1290.0, "series": [{"data": [[0.0, 18.0], [0.1, 30.0], [0.2, 36.0], [0.3, 41.0], [0.4, 50.0], [0.5, 61.0], [0.6, 67.0], [0.7, 73.0], [0.8, 78.0], [0.9, 83.0], [1.0, 89.0], [1.1, 96.0], [1.2, 101.0], [1.3, 106.0], [1.4, 110.0], [1.5, 114.0], [1.6, 118.0], [1.7, 122.0], [1.8, 126.0], [1.9, 129.0], [2.0, 134.0], [2.1, 138.0], [2.2, 143.0], [2.3, 150.0], [2.4, 155.0], [2.5, 162.0], [2.6, 169.0], [2.7, 178.0], [2.8, 183.0], [2.9, 191.0], [3.0, 200.0], [3.1, 213.0], [3.2, 220.0], [3.3, 225.0], [3.4, 229.0], [3.5, 235.0], [3.6, 245.0], [3.7, 252.0], [3.8, 257.0], [3.9, 263.0], [4.0, 268.0], [4.1, 273.0], [4.2, 277.0], [4.3, 285.0], [4.4, 287.0], [4.5, 293.0], [4.6, 296.0], [4.7, 299.0], [4.8, 302.0], [4.9, 304.0], [5.0, 306.0], [5.1, 307.0], [5.2, 309.0], [5.3, 310.0], [5.4, 311.0], [5.5, 312.0], [5.6, 314.0], [5.7, 314.0], [5.8, 315.0], [5.9, 316.0], [6.0, 317.0], [6.1, 318.0], [6.2, 319.0], [6.3, 321.0], [6.4, 322.0], [6.5, 323.0], [6.6, 324.0], [6.7, 325.0], [6.8, 326.0], [6.9, 327.0], [7.0, 328.0], [7.1, 329.0], [7.2, 330.0], [7.3, 331.0], [7.4, 332.0], [7.5, 332.0], [7.6, 333.0], [7.7, 333.0], [7.8, 334.0], [7.9, 334.0], [8.0, 335.0], [8.1, 335.0], [8.2, 336.0], [8.3, 336.0], [8.4, 337.0], [8.5, 337.0], [8.6, 338.0], [8.7, 338.0], [8.8, 339.0], [8.9, 339.0], [9.0, 340.0], [9.1, 340.0], [9.2, 341.0], [9.3, 341.0], [9.4, 342.0], [9.5, 342.0], [9.6, 343.0], [9.7, 343.0], [9.8, 343.0], [9.9, 344.0], [10.0, 344.0], [10.1, 344.0], [10.2, 345.0], [10.3, 345.0], [10.4, 345.0], [10.5, 346.0], [10.6, 346.0], [10.7, 347.0], [10.8, 347.0], [10.9, 347.0], [11.0, 348.0], [11.1, 348.0], [11.2, 348.0], [11.3, 349.0], [11.4, 349.0], [11.5, 349.0], [11.6, 349.0], [11.7, 350.0], [11.8, 350.0], [11.9, 350.0], [12.0, 350.0], [12.1, 350.0], [12.2, 351.0], [12.3, 351.0], [12.4, 351.0], [12.5, 351.0], [12.6, 352.0], [12.7, 352.0], [12.8, 352.0], [12.9, 353.0], [13.0, 353.0], [13.1, 353.0], [13.2, 353.0], [13.3, 354.0], [13.4, 354.0], [13.5, 354.0], [13.6, 354.0], [13.7, 355.0], [13.8, 355.0], [13.9, 355.0], [14.0, 355.0], [14.1, 356.0], [14.2, 356.0], [14.3, 356.0], [14.4, 356.0], [14.5, 357.0], [14.6, 357.0], [14.7, 357.0], [14.8, 357.0], [14.9, 357.0], [15.0, 358.0], [15.1, 358.0], [15.2, 358.0], [15.3, 358.0], [15.4, 358.0], [15.5, 359.0], [15.6, 359.0], [15.7, 359.0], [15.8, 359.0], [15.9, 360.0], [16.0, 360.0], [16.1, 360.0], [16.2, 360.0], [16.3, 360.0], [16.4, 360.0], [16.5, 361.0], [16.6, 361.0], [16.7, 361.0], [16.8, 361.0], [16.9, 361.0], [17.0, 361.0], [17.1, 362.0], [17.2, 362.0], [17.3, 362.0], [17.4, 362.0], [17.5, 362.0], [17.6, 362.0], [17.7, 363.0], [17.8, 363.0], [17.9, 363.0], [18.0, 363.0], [18.1, 363.0], [18.2, 363.0], [18.3, 364.0], [18.4, 364.0], [18.5, 364.0], [18.6, 364.0], [18.7, 364.0], [18.8, 364.0], [18.9, 365.0], [19.0, 365.0], [19.1, 365.0], [19.2, 365.0], [19.3, 365.0], [19.4, 365.0], [19.5, 366.0], [19.6, 366.0], [19.7, 366.0], [19.8, 366.0], [19.9, 366.0], [20.0, 366.0], [20.1, 367.0], [20.2, 367.0], [20.3, 367.0], [20.4, 367.0], [20.5, 367.0], [20.6, 368.0], [20.7, 368.0], [20.8, 368.0], [20.9, 368.0], [21.0, 368.0], [21.1, 368.0], [21.2, 369.0], [21.3, 369.0], [21.4, 369.0], [21.5, 369.0], [21.6, 369.0], [21.7, 369.0], [21.8, 369.0], [21.9, 370.0], [22.0, 370.0], [22.1, 370.0], [22.2, 370.0], [22.3, 370.0], [22.4, 371.0], [22.5, 371.0], [22.6, 371.0], [22.7, 371.0], [22.8, 371.0], [22.9, 372.0], [23.0, 372.0], [23.1, 372.0], [23.2, 372.0], [23.3, 372.0], [23.4, 372.0], [23.5, 373.0], [23.6, 373.0], [23.7, 373.0], [23.8, 373.0], [23.9, 373.0], [24.0, 374.0], [24.1, 374.0], [24.2, 374.0], [24.3, 374.0], [24.4, 374.0], [24.5, 374.0], [24.6, 375.0], [24.7, 375.0], [24.8, 375.0], [24.9, 375.0], [25.0, 375.0], [25.1, 376.0], [25.2, 376.0], [25.3, 376.0], [25.4, 376.0], [25.5, 377.0], [25.6, 377.0], [25.7, 377.0], [25.8, 377.0], [25.9, 377.0], [26.0, 377.0], [26.1, 378.0], [26.2, 378.0], [26.3, 378.0], [26.4, 378.0], [26.5, 378.0], [26.6, 379.0], [26.7, 379.0], [26.8, 379.0], [26.9, 379.0], [27.0, 379.0], [27.1, 380.0], [27.2, 380.0], [27.3, 380.0], [27.4, 380.0], [27.5, 380.0], [27.6, 380.0], [27.7, 381.0], [27.8, 381.0], [27.9, 381.0], [28.0, 381.0], [28.1, 382.0], [28.2, 382.0], [28.3, 382.0], [28.4, 382.0], [28.5, 382.0], [28.6, 383.0], [28.7, 383.0], [28.8, 383.0], [28.9, 383.0], [29.0, 384.0], [29.1, 384.0], [29.2, 384.0], [29.3, 384.0], [29.4, 384.0], [29.5, 385.0], [29.6, 385.0], [29.7, 385.0], [29.8, 385.0], [29.9, 385.0], [30.0, 385.0], [30.1, 386.0], [30.2, 386.0], [30.3, 386.0], [30.4, 386.0], [30.5, 386.0], [30.6, 386.0], [30.7, 387.0], [30.8, 387.0], [30.9, 387.0], [31.0, 387.0], [31.1, 387.0], [31.2, 388.0], [31.3, 388.0], [31.4, 388.0], [31.5, 388.0], [31.6, 388.0], [31.7, 389.0], [31.8, 389.0], [31.9, 389.0], [32.0, 389.0], [32.1, 389.0], [32.2, 390.0], [32.3, 390.0], [32.4, 390.0], [32.5, 390.0], [32.6, 390.0], [32.7, 391.0], [32.8, 391.0], [32.9, 391.0], [33.0, 391.0], [33.1, 391.0], [33.2, 391.0], [33.3, 391.0], [33.4, 392.0], [33.5, 392.0], [33.6, 392.0], [33.7, 392.0], [33.8, 392.0], [33.9, 393.0], [34.0, 393.0], [34.1, 393.0], [34.2, 393.0], [34.3, 393.0], [34.4, 393.0], [34.5, 394.0], [34.6, 394.0], [34.7, 394.0], [34.8, 394.0], [34.9, 394.0], [35.0, 395.0], [35.1, 395.0], [35.2, 395.0], [35.3, 395.0], [35.4, 395.0], [35.5, 395.0], [35.6, 396.0], [35.7, 396.0], [35.8, 396.0], [35.9, 396.0], [36.0, 396.0], [36.1, 397.0], [36.2, 397.0], [36.3, 397.0], [36.4, 397.0], [36.5, 398.0], [36.6, 398.0], [36.7, 398.0], [36.8, 398.0], [36.9, 398.0], [37.0, 399.0], [37.1, 399.0], [37.2, 399.0], [37.3, 399.0], [37.4, 399.0], [37.5, 400.0], [37.6, 400.0], [37.7, 400.0], [37.8, 400.0], [37.9, 400.0], [38.0, 401.0], [38.1, 401.0], [38.2, 401.0], [38.3, 401.0], [38.4, 402.0], [38.5, 402.0], [38.6, 402.0], [38.7, 402.0], [38.8, 402.0], [38.9, 403.0], [39.0, 403.0], [39.1, 403.0], [39.2, 403.0], [39.3, 404.0], [39.4, 404.0], [39.5, 404.0], [39.6, 404.0], [39.7, 404.0], [39.8, 404.0], [39.9, 405.0], [40.0, 405.0], [40.1, 405.0], [40.2, 405.0], [40.3, 405.0], [40.4, 406.0], [40.5, 406.0], [40.6, 406.0], [40.7, 406.0], [40.8, 407.0], [40.9, 407.0], [41.0, 407.0], [41.1, 407.0], [41.2, 408.0], [41.3, 408.0], [41.4, 408.0], [41.5, 408.0], [41.6, 408.0], [41.7, 409.0], [41.8, 409.0], [41.9, 409.0], [42.0, 409.0], [42.1, 410.0], [42.2, 410.0], [42.3, 410.0], [42.4, 410.0], [42.5, 411.0], [42.6, 411.0], [42.7, 411.0], [42.8, 412.0], [42.9, 412.0], [43.0, 412.0], [43.1, 413.0], [43.2, 413.0], [43.3, 413.0], [43.4, 413.0], [43.5, 414.0], [43.6, 414.0], [43.7, 414.0], [43.8, 415.0], [43.9, 415.0], [44.0, 415.0], [44.1, 416.0], [44.2, 416.0], [44.3, 416.0], [44.4, 416.0], [44.5, 417.0], [44.6, 417.0], [44.7, 418.0], [44.8, 418.0], [44.9, 418.0], [45.0, 418.0], [45.1, 419.0], [45.2, 419.0], [45.3, 419.0], [45.4, 420.0], [45.5, 420.0], [45.6, 420.0], [45.7, 420.0], [45.8, 421.0], [45.9, 421.0], [46.0, 421.0], [46.1, 422.0], [46.2, 422.0], [46.3, 422.0], [46.4, 423.0], [46.5, 423.0], [46.6, 423.0], [46.7, 423.0], [46.8, 424.0], [46.9, 424.0], [47.0, 424.0], [47.1, 425.0], [47.2, 425.0], [47.3, 425.0], [47.4, 426.0], [47.5, 426.0], [47.6, 426.0], [47.7, 427.0], [47.8, 427.0], [47.9, 427.0], [48.0, 427.0], [48.1, 428.0], [48.2, 428.0], [48.3, 428.0], [48.4, 429.0], [48.5, 429.0], [48.6, 429.0], [48.7, 430.0], [48.8, 430.0], [48.9, 430.0], [49.0, 430.0], [49.1, 431.0], [49.2, 431.0], [49.3, 431.0], [49.4, 432.0], [49.5, 432.0], [49.6, 432.0], [49.7, 433.0], [49.8, 433.0], [49.9, 434.0], [50.0, 434.0], [50.1, 434.0], [50.2, 435.0], [50.3, 435.0], [50.4, 435.0], [50.5, 435.0], [50.6, 436.0], [50.7, 436.0], [50.8, 436.0], [50.9, 437.0], [51.0, 437.0], [51.1, 438.0], [51.2, 438.0], [51.3, 438.0], [51.4, 439.0], [51.5, 439.0], [51.6, 439.0], [51.7, 440.0], [51.8, 440.0], [51.9, 440.0], [52.0, 440.0], [52.1, 441.0], [52.2, 441.0], [52.3, 441.0], [52.4, 441.0], [52.5, 442.0], [52.6, 442.0], [52.7, 442.0], [52.8, 443.0], [52.9, 443.0], [53.0, 443.0], [53.1, 443.0], [53.2, 444.0], [53.3, 444.0], [53.4, 444.0], [53.5, 445.0], [53.6, 445.0], [53.7, 445.0], [53.8, 445.0], [53.9, 446.0], [54.0, 446.0], [54.1, 446.0], [54.2, 447.0], [54.3, 447.0], [54.4, 447.0], [54.5, 448.0], [54.6, 448.0], [54.7, 449.0], [54.8, 449.0], [54.9, 449.0], [55.0, 449.0], [55.1, 450.0], [55.2, 450.0], [55.3, 450.0], [55.4, 451.0], [55.5, 451.0], [55.6, 451.0], [55.7, 452.0], [55.8, 452.0], [55.9, 452.0], [56.0, 452.0], [56.1, 453.0], [56.2, 453.0], [56.3, 453.0], [56.4, 454.0], [56.5, 454.0], [56.6, 454.0], [56.7, 455.0], [56.8, 455.0], [56.9, 455.0], [57.0, 456.0], [57.1, 456.0], [57.2, 456.0], [57.3, 457.0], [57.4, 457.0], [57.5, 458.0], [57.6, 458.0], [57.7, 458.0], [57.8, 459.0], [57.9, 459.0], [58.0, 459.0], [58.1, 460.0], [58.2, 460.0], [58.3, 461.0], [58.4, 461.0], [58.5, 461.0], [58.6, 462.0], [58.7, 462.0], [58.8, 463.0], [58.9, 463.0], [59.0, 463.0], [59.1, 464.0], [59.2, 464.0], [59.3, 464.0], [59.4, 465.0], [59.5, 465.0], [59.6, 465.0], [59.7, 466.0], [59.8, 466.0], [59.9, 467.0], [60.0, 467.0], [60.1, 468.0], [60.2, 468.0], [60.3, 468.0], [60.4, 469.0], [60.5, 469.0], [60.6, 469.0], [60.7, 470.0], [60.8, 470.0], [60.9, 471.0], [61.0, 471.0], [61.1, 472.0], [61.2, 472.0], [61.3, 472.0], [61.4, 473.0], [61.5, 473.0], [61.6, 474.0], [61.7, 474.0], [61.8, 474.0], [61.9, 475.0], [62.0, 475.0], [62.1, 476.0], [62.2, 476.0], [62.3, 477.0], [62.4, 477.0], [62.5, 478.0], [62.6, 478.0], [62.7, 478.0], [62.8, 479.0], [62.9, 479.0], [63.0, 479.0], [63.1, 480.0], [63.2, 480.0], [63.3, 480.0], [63.4, 481.0], [63.5, 481.0], [63.6, 482.0], [63.7, 482.0], [63.8, 482.0], [63.9, 483.0], [64.0, 483.0], [64.1, 484.0], [64.2, 484.0], [64.3, 484.0], [64.4, 485.0], [64.5, 485.0], [64.6, 486.0], [64.7, 486.0], [64.8, 486.0], [64.9, 487.0], [65.0, 487.0], [65.1, 487.0], [65.2, 488.0], [65.3, 488.0], [65.4, 489.0], [65.5, 489.0], [65.6, 489.0], [65.7, 490.0], [65.8, 490.0], [65.9, 491.0], [66.0, 491.0], [66.1, 491.0], [66.2, 492.0], [66.3, 492.0], [66.4, 493.0], [66.5, 493.0], [66.6, 494.0], [66.7, 494.0], [66.8, 494.0], [66.9, 495.0], [67.0, 495.0], [67.1, 496.0], [67.2, 496.0], [67.3, 496.0], [67.4, 497.0], [67.5, 497.0], [67.6, 497.0], [67.7, 498.0], [67.8, 498.0], [67.9, 498.0], [68.0, 499.0], [68.1, 499.0], [68.2, 500.0], [68.3, 500.0], [68.4, 501.0], [68.5, 501.0], [68.6, 501.0], [68.7, 502.0], [68.8, 502.0], [68.9, 502.0], [69.0, 503.0], [69.1, 503.0], [69.2, 504.0], [69.3, 504.0], [69.4, 505.0], [69.5, 505.0], [69.6, 506.0], [69.7, 506.0], [69.8, 506.0], [69.9, 506.0], [70.0, 507.0], [70.1, 507.0], [70.2, 507.0], [70.3, 508.0], [70.4, 508.0], [70.5, 508.0], [70.6, 509.0], [70.7, 509.0], [70.8, 509.0], [70.9, 510.0], [71.0, 510.0], [71.1, 510.0], [71.2, 511.0], [71.3, 511.0], [71.4, 511.0], [71.5, 512.0], [71.6, 512.0], [71.7, 512.0], [71.8, 513.0], [71.9, 513.0], [72.0, 514.0], [72.1, 514.0], [72.2, 514.0], [72.3, 515.0], [72.4, 515.0], [72.5, 516.0], [72.6, 516.0], [72.7, 516.0], [72.8, 517.0], [72.9, 517.0], [73.0, 517.0], [73.1, 518.0], [73.2, 518.0], [73.3, 519.0], [73.4, 519.0], [73.5, 519.0], [73.6, 519.0], [73.7, 520.0], [73.8, 520.0], [73.9, 521.0], [74.0, 521.0], [74.1, 521.0], [74.2, 522.0], [74.3, 522.0], [74.4, 523.0], [74.5, 523.0], [74.6, 523.0], [74.7, 524.0], [74.8, 524.0], [74.9, 524.0], [75.0, 525.0], [75.1, 525.0], [75.2, 525.0], [75.3, 525.0], [75.4, 526.0], [75.5, 526.0], [75.6, 526.0], [75.7, 527.0], [75.8, 528.0], [75.9, 528.0], [76.0, 528.0], [76.1, 529.0], [76.2, 529.0], [76.3, 530.0], [76.4, 530.0], [76.5, 530.0], [76.6, 531.0], [76.7, 531.0], [76.8, 531.0], [76.9, 532.0], [77.0, 532.0], [77.1, 533.0], [77.2, 533.0], [77.3, 533.0], [77.4, 534.0], [77.5, 534.0], [77.6, 535.0], [77.7, 535.0], [77.8, 536.0], [77.9, 537.0], [78.0, 537.0], [78.1, 537.0], [78.2, 538.0], [78.3, 538.0], [78.4, 539.0], [78.5, 539.0], [78.6, 540.0], [78.7, 540.0], [78.8, 541.0], [78.9, 541.0], [79.0, 542.0], [79.1, 543.0], [79.2, 543.0], [79.3, 544.0], [79.4, 544.0], [79.5, 545.0], [79.6, 545.0], [79.7, 546.0], [79.8, 546.0], [79.9, 546.0], [80.0, 547.0], [80.1, 547.0], [80.2, 548.0], [80.3, 549.0], [80.4, 549.0], [80.5, 549.0], [80.6, 550.0], [80.7, 550.0], [80.8, 551.0], [80.9, 552.0], [81.0, 552.0], [81.1, 552.0], [81.2, 553.0], [81.3, 554.0], [81.4, 554.0], [81.5, 554.0], [81.6, 555.0], [81.7, 555.0], [81.8, 556.0], [81.9, 556.0], [82.0, 557.0], [82.1, 557.0], [82.2, 558.0], [82.3, 558.0], [82.4, 559.0], [82.5, 559.0], [82.6, 560.0], [82.7, 560.0], [82.8, 560.0], [82.9, 561.0], [83.0, 561.0], [83.1, 562.0], [83.2, 562.0], [83.3, 563.0], [83.4, 564.0], [83.5, 564.0], [83.6, 565.0], [83.7, 565.0], [83.8, 566.0], [83.9, 566.0], [84.0, 567.0], [84.1, 567.0], [84.2, 568.0], [84.3, 569.0], [84.4, 569.0], [84.5, 570.0], [84.6, 571.0], [84.7, 572.0], [84.8, 572.0], [84.9, 573.0], [85.0, 573.0], [85.1, 574.0], [85.2, 575.0], [85.3, 576.0], [85.4, 577.0], [85.5, 578.0], [85.6, 579.0], [85.7, 580.0], [85.8, 580.0], [85.9, 581.0], [86.0, 582.0], [86.1, 582.0], [86.2, 583.0], [86.3, 584.0], [86.4, 585.0], [86.5, 586.0], [86.6, 587.0], [86.7, 588.0], [86.8, 589.0], [86.9, 590.0], [87.0, 591.0], [87.1, 593.0], [87.2, 593.0], [87.3, 594.0], [87.4, 595.0], [87.5, 596.0], [87.6, 597.0], [87.7, 598.0], [87.8, 599.0], [87.9, 600.0], [88.0, 601.0], [88.1, 601.0], [88.2, 603.0], [88.3, 604.0], [88.4, 605.0], [88.5, 607.0], [88.6, 607.0], [88.7, 608.0], [88.8, 609.0], [88.9, 610.0], [89.0, 612.0], [89.1, 613.0], [89.2, 615.0], [89.3, 616.0], [89.4, 618.0], [89.5, 619.0], [89.6, 620.0], [89.7, 621.0], [89.8, 623.0], [89.9, 625.0], [90.0, 626.0], [90.1, 628.0], [90.2, 629.0], [90.3, 630.0], [90.4, 632.0], [90.5, 633.0], [90.6, 634.0], [90.7, 635.0], [90.8, 636.0], [90.9, 637.0], [91.0, 638.0], [91.1, 639.0], [91.2, 640.0], [91.3, 641.0], [91.4, 643.0], [91.5, 644.0], [91.6, 645.0], [91.7, 647.0], [91.8, 648.0], [91.9, 650.0], [92.0, 651.0], [92.1, 654.0], [92.2, 656.0], [92.3, 657.0], [92.4, 659.0], [92.5, 660.0], [92.6, 661.0], [92.7, 663.0], [92.8, 665.0], [92.9, 667.0], [93.0, 668.0], [93.1, 670.0], [93.2, 672.0], [93.3, 673.0], [93.4, 675.0], [93.5, 677.0], [93.6, 679.0], [93.7, 681.0], [93.8, 683.0], [93.9, 684.0], [94.0, 686.0], [94.1, 688.0], [94.2, 689.0], [94.3, 691.0], [94.4, 694.0], [94.5, 694.0], [94.6, 695.0], [94.7, 696.0], [94.8, 697.0], [94.9, 699.0], [95.0, 700.0], [95.1, 702.0], [95.2, 703.0], [95.3, 704.0], [95.4, 706.0], [95.5, 708.0], [95.6, 709.0], [95.7, 711.0], [95.8, 712.0], [95.9, 714.0], [96.0, 716.0], [96.1, 719.0], [96.2, 723.0], [96.3, 725.0], [96.4, 728.0], [96.5, 730.0], [96.6, 733.0], [96.7, 736.0], [96.8, 738.0], [96.9, 740.0], [97.0, 743.0], [97.1, 747.0], [97.2, 749.0], [97.3, 753.0], [97.4, 757.0], [97.5, 762.0], [97.6, 763.0], [97.7, 764.0], [97.8, 769.0], [97.9, 773.0], [98.0, 777.0], [98.1, 781.0], [98.2, 785.0], [98.3, 792.0], [98.4, 797.0], [98.5, 801.0], [98.6, 804.0], [98.7, 808.0], [98.8, 813.0], [98.9, 817.0], [99.0, 826.0], [99.1, 833.0], [99.2, 842.0], [99.3, 848.0], [99.4, 857.0], [99.5, 865.0], [99.6, 874.0], [99.7, 878.0], [99.8, 885.0], [99.9, 956.0], [100.0, 1290.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4129.0, "series": [{"data": [[0.0, 145.0], [600.0, 892.0], [300.0, 4129.0], [1200.0, 1.0], [700.0, 446.0], [100.0, 232.0], [200.0, 217.0], [400.0, 3875.0], [800.0, 173.0], [900.0, 12.0], [500.0, 2493.0], [1000.0, 8.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3993.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8630.0, "series": [{"data": [[0.0, 8630.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3993.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 30.376573088092943, "minX": 1.79685792E12, "maxY": 50.0, "series": [{"data": [[1.79685804E12, 49.75800079020151], [1.79685792E12, 30.376573088092943], [1.79685798E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685804E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 55.400000000000006, "minX": 1.0, "maxY": 621.5, "series": [{"data": [[2.0, 323.0], [3.0, 325.0], [4.0, 323.0], [5.0, 324.0], [6.0, 324.0], [7.0, 291.0], [8.0, 190.1], [9.0, 55.400000000000006], [10.0, 78.54166666666666], [11.0, 92.17241379310342], [12.0, 102.76190476190474], [13.0, 133.04545454545453], [14.0, 112.66666666666669], [15.0, 136.26086956521738], [16.0, 132.60714285714286], [17.0, 138.80769230769232], [18.0, 155.57692307692307], [19.0, 157.15], [20.0, 179.26923076923075], [21.0, 162.04166666666666], [22.0, 175.42857142857142], [23.0, 178.8148148148148], [24.0, 242.30769230769232], [25.0, 301.0], [26.0, 339.27777777777777], [27.0, 308.4117647058824], [28.0, 278.7727272727273], [29.0, 241.8928571428572], [30.0, 231.45833333333334], [31.0, 273.125], [32.0, 301.14285714285717], [33.0, 458.4], [34.0, 338.9130434782609], [35.0, 328.29166666666663], [36.0, 291.1923076923077], [37.0, 285.4545454545455], [38.0, 346.45], [39.0, 378.6666666666666], [40.0, 365.91999999999996], [41.0, 334.4800000000001], [42.0, 352.52941176470586], [43.0, 425.30434782608694], [44.0, 434.52173913043475], [45.0, 422.99999999999994], [46.0, 519.1666666666666], [47.0, 621.5], [48.0, 597.5], [49.0, 398.8333333333334], [50.0, 471.2583104866327], [1.0, 401.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.297076764636074, 455.5513744751658]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3012.9166666666665, "minX": 1.79685792E12, "maxY": 890925.7333333333, "series": [{"data": [[1.79685804E12, 690854.2], [1.79685792E12, 140981.93333333332], [1.79685798E12, 890925.7333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685804E12, 14764.166666666666], [1.79685792E12, 3012.9166666666665], [1.79685798E12, 19040.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685804E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 310.4472410454984, "minX": 1.79685792E12, "maxY": 482.2291584354002, "series": [{"data": [[1.79685804E12, 482.2291584354002], [1.79685792E12, 310.4472410454984], [1.79685798E12, 457.82613357843184]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685804E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 310.3978702807359, "minX": 1.79685792E12, "maxY": 482.220861319637, "series": [{"data": [[1.79685804E12, 482.220861319637], [1.79685792E12, 310.3978702807359], [1.79685798E12, 457.803768382354]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685804E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685792E12, "maxY": 11.960309777347534, "series": [{"data": [[1.79685804E12, 0.0], [1.79685792E12, 11.960309777347534], [1.79685798E12, 1.9439338235294117]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685804E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 18.0, "minX": 1.79685792E12, "maxY": 1290.0, "series": [{"data": [[1.79685804E12, 876.0], [1.79685792E12, 1290.0], [1.79685798E12, 1010.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685804E12, 669.0], [1.79685792E12, 612.2], [1.79685798E12, 588.1000000000004]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685804E12, 815.3699999999999], [1.79685792E12, 979.5999999999997], [1.79685798E12, 808.4200000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685804E12, 727.8499999999995], [1.79685792E12, 748.7999999999997], [1.79685798E12, 660.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685804E12, 281.0], [1.79685792E12, 18.0], [1.79685798E12, 289.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685804E12, 454.0], [1.79685792E12, 273.0], [1.79685798E12, 431.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685804E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 33.0, "minX": 38.0, "maxY": 799.0, "series": [{"data": [[38.0, 33.0], [55.0, 657.0], [59.0, 641.0], [60.0, 799.0], [65.0, 783.5], [69.0, 620.0], [71.0, 611.0], [70.0, 692.5], [74.0, 548.5], [72.0, 633.0], [77.0, 470.0], [83.0, 660.0], [82.0, 630.5], [80.0, 425.0], [87.0, 621.0], [86.0, 519.5], [90.0, 373.0], [89.0, 562.5], [91.0, 519.0], [88.0, 688.0], [92.0, 599.5], [93.0, 508.5], [95.0, 401.0], [94.0, 416.0], [97.0, 448.5], [98.0, 509.5], [99.0, 522.0], [101.0, 413.0], [102.0, 455.0], [107.0, 418.0], [104.0, 403.0], [106.0, 424.0], [105.0, 485.5], [110.0, 468.5], [108.0, 430.0], [109.0, 417.0], [111.0, 448.0], [115.0, 421.0], [114.0, 427.0], [113.0, 410.0], [112.0, 426.0], [118.0, 336.0], [119.0, 409.0], [117.0, 404.0], [116.0, 396.0], [120.0, 351.5], [122.0, 343.5], [123.0, 414.0], [121.0, 377.0], [126.0, 392.5], [127.0, 399.0], [125.0, 401.0], [128.0, 370.5], [133.0, 398.0], [131.0, 368.0], [129.0, 386.0], [130.0, 384.0], [137.0, 374.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 33.0, "minX": 38.0, "maxY": 799.0, "series": [{"data": [[38.0, 33.0], [55.0, 657.0], [59.0, 641.0], [60.0, 799.0], [65.0, 783.0], [69.0, 620.0], [71.0, 611.0], [70.0, 692.5], [74.0, 548.5], [72.0, 633.0], [77.0, 470.0], [83.0, 660.0], [82.0, 630.5], [80.0, 425.0], [87.0, 621.0], [86.0, 519.5], [90.0, 373.0], [89.0, 562.5], [91.0, 519.0], [88.0, 688.0], [92.0, 599.5], [93.0, 508.5], [95.0, 401.0], [94.0, 416.0], [97.0, 448.5], [98.0, 509.5], [99.0, 522.0], [101.0, 413.0], [102.0, 455.0], [107.0, 418.0], [104.0, 403.0], [106.0, 424.0], [105.0, 485.5], [110.0, 468.5], [108.0, 430.0], [109.0, 417.0], [111.0, 448.0], [115.0, 421.0], [114.0, 427.0], [113.0, 410.0], [112.0, 426.0], [118.0, 336.0], [119.0, 409.0], [117.0, 404.0], [116.0, 396.0], [120.0, 351.5], [122.0, 343.5], [123.0, 414.0], [121.0, 377.0], [126.0, 392.5], [127.0, 399.0], [125.0, 401.0], [128.0, 370.5], [133.0, 398.0], [131.0, 368.0], [129.0, 385.0], [130.0, 384.0], [137.0, 374.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 18.05, "minX": 1.79685792E12, "maxY": 108.8, "series": [{"data": [[1.79685804E12, 83.53333333333333], [1.79685792E12, 18.05], [1.79685798E12, 108.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685804E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 17.216666666666665, "minX": 1.79685792E12, "maxY": 108.8, "series": [{"data": [[1.79685804E12, 84.36666666666666], [1.79685792E12, 17.216666666666665], [1.79685798E12, 108.8]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685804E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 17.216666666666665, "minX": 1.79685792E12, "maxY": 108.8, "series": [{"data": [[1.79685804E12, 84.36666666666666], [1.79685792E12, 17.216666666666665], [1.79685798E12, 108.8]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685804E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 17.216666666666665, "minX": 1.79685792E12, "maxY": 108.8, "series": [{"data": [[1.79685804E12, 84.36666666666666], [1.79685792E12, 17.216666666666665], [1.79685798E12, 108.8]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685804E12, "title": "Total Transactions Per Second"}},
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

